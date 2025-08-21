const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
const video = document.querySelector(".video");
const source = document.querySelector(".source");
const name = document.querySelector(".name");

const data = [
  {
    title: "Meme 1",
    src: "https://packaged-media.redd.it/4ezd72pi0ejf1/pb/m2-res_854p.mp4?m=DASHPlaylist.mpd&v=1&e=1755788400&s=360b931ad0601ae7a202fb8bfcb8d1bdce0b7dc6",
  },
  {
    title: "Meme 2",
    src: "https://packaged-media.redd.it/zikvjasmlbkf1/pb/m2-res_480p.mp4?m=DASHPlaylist.mpd&v=1&e=1755788400&s=274282525eada61fa3e270efb18a2ef2c3765289",
  },
  {
    title: "Meme 3",
    src: "video2.mp4",
  },
];

let count = 0;

function update(index) {
  video.src = data[index].src;
  name.textContent = data[index].title;
}

next.addEventListener("click", () => {
  if (count < data.length - 1) {
    count++;
    update(count);
  }
});

prev.addEventListener("click", () => {
  if (count > 0) {
    count--;
    update(count);
  }
});

update(count); //initial load
