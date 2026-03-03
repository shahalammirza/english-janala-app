const createElementFunc = (arr)=>{
    const synonymsItem = arr.map((el) => `<span>${el}</span>`)
    console.log(synonymsItem.join(" "))
}

const synonyms = ['hi', 'hello', 'food'];
// console.log(synonyms);

createElementFunc(synonyms)