const img1 = document.getElementById("img0")
const tit1 = document.getElementById("title")
const prc1 = document.getElementById("pri")
const descr1 = document.getElementById("descr")
const row = document.getElementById("prodt")

async function datataking() {
    const rawdata = await fetch('https://fakestoreapi.com/products/1')
    const jsdata = await rawdata.json()
    console.log(jsdata)
    addingdata(jsdata)

}
function addingdata(pro) {
    img1.src = pro.image
    tit1.innerText = pro.title
    prc1.innerHTML = pro.price
    descr1.innerText = pro.description
}

// async function adddata() {
//     for (let i = 1; i < 6; i++) {
//         if (i < 5) {
//             var img = document.getElementById(`img${i}`)
//             var tit = document.getElementById(`title${i}`)
//             var prc = document.getElementById(`pri${i}`)
//         }
//         const j = i + 1
//         const rawdata = await fetch(`https://fakestoreapi.com/products/${j}`)
//         const data = await rawdata.json()

//         img.src = data.image
//         tit.innerText = data.title
//         prc.innerHTML = data.price
//         console.log(data.price)

//     }
// }
// adddata()

// async function adddata() {
//     const rawdata = await fetch(`https://fakestoreapi.com/products`)
//     const data = await rawdata.json()

//     console.log(data[1])
//     for(let j = 1;j <5;j++){
//         let img = document.getElementById(`img${j}`)
//         let tit = document.getElementById(`title${j}`)
//         let prc = document.getElementById(`pri${j}`)
//         console.log(j)
//         // console.log(element)
//         let i = j + 1
//         img.src = data[i].image
//         tit.innerText = data[i].title
//         prc.innerHTML = data[i].price
//         }
// }
// adddata()

async function adddate(params) {
    const rawdata = await fetch(`https://fakestoreapi.com/products`)
    const data = await rawdata.json()
    data.forEach(pro => {
        
        const addarticle = document.createElement('article')
        addarticle.classList.add("card")
        const imgtag = document.createElement('img')
        addarticle.appendChild(imgtag)
        imgtag.src = pro.image
        imgtag.classList.add("imgsize")
        const title = document.createElement('h3')
        addarticle.appendChild(title)
        title.innerHTML = pro.title
        const price = document.createElement('p')
        addarticle.appendChild(price)
        price.innerHTML = pro.price
        row.appendChild(addarticle)
        console.log(pro.image)
    });

}

adddate()

datataking()