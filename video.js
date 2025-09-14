
//timeSet

function getTime(time) {

    const hour = parseInt(time / 3600);
    let remainingSecond = time % 3600;
    const minute = parseInt(remainingSecond / 60);
    remainingSecond = remainingSecond % 60;
    return `${hour} hour ${minute} minute ${remainingSecond} second ago`;

}
//button remove korar way
const removeActive = () => {
    const buttons = document.getElementsByClassName('btn-container');
    console.log(buttons)
    for (let btn of buttons) {
        btn.classList.remove('active')
    }
}
//VIDEO details

const loadVideoDetails=async (videoId)=>{
    console.log(videoId)
    const uri =`https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`
    const res =await fetch(uri);
    const data = await res.json()
    displayDetails(data.video)
 
}
const displayDetails=(video)=>{
  console.log(video)

  const detailsCon=document.getElementById("model-content");

  detailsCon.innerHTML=`
  <img src=${video.thumbnail} />
  <p>${video.description}</p>
  
  `

  //way-1
  document.getElementById("showModelData").click();
  //way 2
  //document.getElementById("customModel").showModal();
}
//category
const loadCategories = () => {
    fetch('https://openapi.programming-hero.com/api/phero-tube/categories')
        .then(res => res.json())
        .then(data => displayCategories(data.categories))
        .catch((error) => console.log(error))
}
//videos
const loadVideos = (searchText ="") => {
    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`)
        .then(res => res.json())
        .then(data => displayVideos(data.videos))
        .catch((error) => console.log(error))
}

const loadCategoryVideo = (id) => {  //--> ekne button ke load koracchi
    // alert(id)
    fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${id}`)
        .then(res => res.json())
        .then(data => {
            removeActive();
            const activeBtn = document.getElementById(`btn-${id}`)
            activeBtn.classList.add('active')
            displayVideos(data.category)
        })
        .catch((error) => console.log(error))
}
//demo 
// const cardDemo = {

// category_id :  "1001",
// description  : "Dive into the rhythm of 'Shape of You,' a captivating track that blends pop sensibilities with vibrant beats. Created by Olivia Mitchell, this song has already gained 100K views since its release. With its infectious melody and heartfelt lyrics, 'Shape of You' is perfect for fans looking for an uplifting musical experience. Let the music take over as Olivia's vocal prowess and unique style create a memorable listening journey.",
// others  :  { views: '100K', posted_date: '16278' },
// thumbnail :"https://i.ibb.co/L1b6xSq/shape.jpg",
// title : "Shape of You",
// video_id :"aaaa",
// profile_picture: 'https://i.ibb.co/D9wWRM6/olivia.jpg', profile_name: 'Olivia Mitchell', verified: '',
// length: 1,
// others: {
// posted_date: "16278",
// views:  "100K"
// }
// }
//videocategory
const displayVideos = (videos) => {
    const videosCon = document.getElementById("videos");
    videosCon.innerHTML = "";
    if (videos.length === 0) {
        videosCon.classList.remove("grid")
        videosCon.innerHTML = `
        <div class=" min-h-[300px] flex flex-col gap-5 justify-center items-center ">
        <img src="assets/icon.png"/>
        <h2 class="text-center text-xl font-bold">
        No Contents Here in this Category </h2>
        </div>
        `
        return;
    }
    else {
        videosCon.classList.add("grid")
    }

    videos.forEach((video) => {
        // console.log(video)
        const card = document.createElement("div");
        card.classList = 'card ';
        card.innerHTML = `
        <figure class="h-[200px] relative">
    <img
      src=${video.thumbnail}
      class="h-full w-full object-cover"
      alt="Shoes" />
      ${video.others.posted_date?.length === 0 ? "" : `<span class="absolute text-xs right-2 bottom-2 bg-black rounded p-1 text-white">
      ${getTime(video.others.posted_date)}</span>`}
      
  </figure>
  <div class="px-0 py-2 flex gap-2">
    <div>
         <img class="h-10 w-10 rounded-full object-cover" src="${video.authors[0].profile_picture}"/>
    </div>
    <div>
    <h2 class="font-bold"> ${video.title}</h2>
    <div class="flex gap-5 items-center">
         <p class="text-grey-400">${video.authors[0].profile_name}</p>

         ${video.authors[0].verified === true ?
                `<img class="h-5 w-5"  src="https://img.icons8.com/?size=48&id=D9RtvkuOe31p&format=png"/>` : ""
            }
          
    </div>
    <p> 
    <button onclick="loadVideoDetails('${video.video_id}')" class= "btn btn-sm btn-error"> Details</button>
    </p>
    <div>  
</div>`;
        videosCon.append(card)

    });

}

//loadCategory
const displayCategories = (categories) => {

    const categoriesCon = document.getElementById("categories");

    categories.forEach((item) => {

        console.log(item)
        const buttonCon = document.createElement("div")
        buttonCon.innerHTML = `
        <button id="btn-${item.category_id}" onclick="loadCategoryVideo(${item.category_id})" class="btn btn-container">
        ${item.category}

        </button>
        
        `
        categoriesCon.append(buttonCon)

    });

}

document.getElementById("search-input").addEventListener('keyup',(event)=>{
    
    loadVideos(event.target.value)

})
loadCategories();
loadVideos();