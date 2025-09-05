const createElements = (arr) => {
  const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
  return htmlElements.join(" ");
};
const manageSpinner = (status) => {
  if (status === true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  } else {
    document.getElementById("word-container").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
};

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const loadLesson = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => {
      displayLesson(json.data);
    });
};

const removeActive = () => {
  const lessonButtons = document.querySelectorAll(".lesson-btn");

  lessonButtons.forEach((btn) => {
    btn.classList.remove("active");
  });
  // console.log(removeActive);
};
const loadLevelWord = (id) => {
  manageSpinner(true);
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActive();
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      clickBtn.classList.add("active");
      displayLevelWord(data.data);
    });
};

const loadWordDetail = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;

  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data);
};
const displayWordDetails = (word) => {
  // console.log(word);
  const detailsBox = document.getElementById("details-container");
  detailsBox.innerHTML = `
  <div>
            <h1 class="text-2xl font-bold">${
              word.word
            }( <i class="fa-solid fa-microphone-lines"></i> :${
    word.pronunciation
  })</h1>
          </div>
          <div>
            <h1 class="font-bold">Meaning</h1>
            <p>${word.meaning}</p>
          </div>
          <div>
            <h1 class="font-bold">Example</h1>
            <p>${word.sentence}</p>
          </div>
          <div>
            <h1 class="font-bold">সমার্থক শব্দ গুলো</h1>
          <div>${createElements(word.synonyms)} </div>
          </div>`;
  document.getElementById("word_modal").showModal();
};
const displayLevelWord = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  if (words.length === 0) {
    wordContainer.innerHTML = ` 
    <div class="text-center col-span-full space-y-3">
        <img class="mx-auto" src="./assets/alert-error.png" alt="">
        <p>এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <h1 class="font-semibold text-3xl">নেক্সট Lesson এ যান</h1>
      </div>
      
      `;
    manageSpinner(false);
    return;
  }
  for (let word of words) {
    const divCard = document.createElement("div");
    divCard.innerHTML = `
      <div class="bg-white  text-center py-10 rounded-2xl ">
        <h1 class="font-bold text-3xl">${
          word.word ? word.word : "শব্দ পাওয়া যায় নি"
        }</h1>
        <p class="my-4">Meaning/Pronunciation</p>
        <h2 class="font-semibold text-lg">"${
          word.meaning ? word.meaning : "অর্থ পাওয়া যায় নি"
        } / ${
      word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যায় নি"
    }"</h2>


        <div class="flex justify-between px-10 mt-10 items-center">
          <button onclick="loadWordDetail(${
            word.id
          })" class=" btn bg-[#1A91FF20] hover:bg-[#1A91FF]"> <i class="fa-solid fa-circle-info"></i></button>
          <button onclick="pronounceWord('${
            word.word
          }')" class="btn bg-[#1A91FF20] hover:bg-[#1A91FF]"> <i class="fa-solid fa-volume-high"></i></button>
        </div>
      </div>
    `;
    wordContainer.appendChild(divCard);
  }
  manageSpinner(false);
};

const displayLesson = (lessons) => {
  const levelContainer = document.getElementById("level-container");

  for (let lesson of lessons) {
    const divContainer = document.createElement("div");
    divContainer.innerHTML = `
         <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline  btn-primary lesson-btn"><i class="fa-solid fa-book-open"></i>lesson-${lesson.level_no}</button>
     
     `;
    levelContainer.appendChild(divContainer);
  }
};
loadLesson();

document.getElementById("search-btn").addEventListener("click", () => {
  removeActive();
  const input = document.getElementById("search-input").value;
  searchValue = input.trim().toLowerCase();
  console.log(searchValue);

  fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res) => res.json())
    .then((data) => {
      const allWords = data.data;

      const filterWords = allWords.filter((word) =>
        word.word.toLowerCase().includes(searchValue)
      );
      displayLevelWord(filterWords);
      console.log(filterWords);
    });
});
