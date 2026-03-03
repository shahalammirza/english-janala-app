// for synonyms function
const createElementFunc = (arr)=>{
    const synonymsItem = arr.map((el) => `<span class="btn">${el}</span>`)
    return(synonymsItem.join(" "))
}

// prononunce word func
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}



// for level
const loadLessons = ()=> {
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then((response) => response.json())
    .then((json) => displayLessons(json.data))
}

// active remove form btn
const activeRemoveFunc = ()=>{
    const lessonBtn = document.querySelectorAll('.lesson_btn');
    lessonBtn.forEach((btn)=> btn.classList.remove('active'))
}

// spinner function
const spinnerFunc = (spinner)=>{
    
    if(spinner == true){
        document.getElementById('spinner').classList.remove('hidden');
        document.getElementById('word_container').classList.add('hidden');
    }else{
        document.getElementById('word_container').classList.remove('hidden');
        document.getElementById('spinner').classList.add('hidden');
    }
}


// for word level
const wordLevel = (id)=>{
    spinnerFunc(true)
    // console.log(id)
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
    .then((res) => res.json())
    .then((data) => {
        activeRemoveFunc(); //remove all btn active class
        const clickBtn = document.getElementById(`lesson-btn-${id}`);
        clickBtn.classList.add('active') //add active class click btn
        displayWordLevel(data.data)
    })

}

// load word details
const loadWordDetail = async (id)=>{
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    // console.log(url)
    const res = await fetch(url)
    const details = await res.json();
    displayWordDetails(details.data);
}



// {
//     "word": "Abundant",
//     "meaning": null,
//     "pronunciation": "অবানডান্ট",
//     "level": 3,
//     "sentence": "Water is abundant in rainy seasons.",
//     "points": 3,
//     "synonyms": [],
//     "id": 1
// }


// display word details
const displayWordDetails = (word)=>{
    console.log(word)
    const wordDetails = document.getElementById('word_details');
    wordDetails.innerHTML = `
        <div class="">
            <h2 class="text-2xl font-bold">${word.word} ( <i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})</h2>
        </div>
        <div class="">
            <h2 class="text-[24px] font-semibold">Meaning</h2>
            <p class="font_bangla text-[24px] font-medium">${word.meaning ? word.meaning :'অর্থ খুঁজে পাওয়া যায়নি'}</p>
        </div>
        <div class="">
            <h2 class="text-[24px] font-semibold">Example</h2>
            <p class="text-[24px]">${word.sentence}</p>
        </div>
        <div class="">
            <h2 class="text-[24px] font-semibold font_bangla">সমার্থক শব্দ গুলো</h2>
            <div>
                ${createElementFunc(word.synonyms)}
            </div>
        </div>
    
    `;
    document.getElementById('word_modal').showModal();
}

// for word level
const displayWordLevel = (words)=>{
    const wordContainer = document.getElementById('word_container');
    wordContainer.innerHTML = '';

    // for empty word any lessons
    if(words.length == 0){
        wordContainer.innerHTML = `
            <div class="text-center col-span-full space-y-4 font_bangla">
                <div class="w-[96px] mx-auto"><img src="./assets/alert-error.png"></div>
                <p class="text-[#79716B] text-[13px]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h2 class="text-[32px] font-medium text-[#292524]">নেক্সট Lesson এ যান</h2>
            </div>
        `
        spinnerFunc(false)
        return
    }

    words.forEach((word) => {
        // console.log(word)

        const card = document.createElement('div');
        card.innerHTML = `
            <div class="bg-white rounded-md shadow-sm py-7 px-5 text-center h-100%">
                <h2 class="text-[32px] font-bold">${word.word ? word.word : "শব্দ খুঁজে পাওয়া যায়নি"}</h2>
                <p class="text-[20px] mt-5 font-medium">Meaning /Pronounciation</p>
                <h4 class="font_bangla mt-6 text-[32px] font-bold">"${word.meaning ? word.meaning : "অর্থ খুঁজে পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation :"উচ্চারণ খুঁজে পাওয়া যায়নি" }"</h4>
                <div class="card_media mt-6 flex justify-between">
                    <button onclick="loadWordDetail(${word.id})" class="btn h-[56px] w-[56px] flex items-center justify-center rounded-sm bg-[#1A91FF10] hover:bg-[#1A91FF70]"><i class="fa-solid fa-circle-info"></i></button>
                    <button onclick="pronounceWord('${word.word}')" class="btn h-[56px] w-[56px] flex items-center justify-center rounded-sm bg-[#1A91FF10] hover:bg-[#1A91FF70]"><i class="fa-solid fa-volume-high"></i></button>
                </div>
            </div>
        `

        wordContainer.append(card)
        
    })
    spinnerFunc(false)
}



// for level
const displayLessons = (lessons) =>{
    // console.log(lessons)
    // 1. Get the container element
    const levelContainer = document.getElementById('level_container');
    levelContainer.innerHTML = ''
    // 2. Get the every lesson
    lessons.forEach((lesson) => {
        // 3. create element
        const btnDiv = document.createElement('div');
        btnDiv.innerHTML = `
            <button id="lesson-btn-${lesson.level_no}" onclick="wordLevel(${lesson.level_no})" class="btn btn-soft btn-primary lesson_btn">
                <i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}
            </button>
        `

        // 4. append to container
        levelContainer.append(btnDiv);
    })
}

loadLessons();


// search working
document.getElementById('search_btn').addEventListener('click', ()=>{
    activeRemoveFunc()
    const input = document.getElementById('input_search');
    const searchValue = input.value.trim().toLowerCase();
    console.log(searchValue)

    fetch('https://openapi.programming-hero.com/api/words/all')
    .then((response) => response.json())
    .then((data) => {
        const allWords = data.data;
        const filterWords = allWords.filter((word) => word.word.toLowerCase().includes(searchValue));
       displayWordLevel(filterWords)
    });
})