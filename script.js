const lines = [
"> booting gratitude.exe...",
"> loading memories...",
"> loading random arguments...",
"> loading reasons to smile...",
"",
"✓ ayang detected ❤️"
];

let i = 0;
const terminal = document.getElementById("terminal-text");

function typeLine(){
  if(i < lines.length){
    terminal.innerHTML += lines[i] + "\n";
    i++;
    setTimeout(typeLine, 600);
  }
}

typeLine();

function showExplorer(){
  document.getElementById("boot-screen").classList.add("hidden");
  document.getElementById("explorer").classList.remove("hidden");
}

function openFile(type){

let content = "";

if(type==="who"){
content=`Hi Ayang,

Sebenarnya aku nggak punya alasan khusus bikin ini.

Aku cuma lagi kepikiran satu hal:

Lucu juga ya.

Dari semua orang yang bisa hadir di hidup aku tahun ini,

ternyata yang datang adalah kamu.

Yang suka ngelawak receh.

Yang kadang cuek.

Yang selalu punya pendapat.

Yang suka bikin aku kesel.

Dan yang entah gimana,
berhasil jadi salah satu hal terbaik
yang aku temuin tahun ini.`;
}

if(type==="learned"){
content=`Hal yang paling aku syukuri dari kenal kamu bukan cuma karena kamu baik.

Tapi karena aku belajar banyak hal baru.

Kamu ngajarin aku cara berpikir lebih dewasa.

Cara lihat sesuatu dari sudut pandang yang berbeda.

Cara lebih tenang.

Cara lebih tegas.

Dan banyak hal yang sebelumnya nggak pernah aku dapetin.

Mungkin kamu nggak sadar.

Tapi aku sadar kok.`;
}

if(type==="likes"){
content=`Yang aku suka dari kamu:

• Lucu banget walaupun kadang nggak sengaja lucu.

• Tegas.

• Punya prinsip.

• Kadang bocil.

• Kadang nyebelin.

• Kadang bikin aku kesel banget.

• Tapi tetap orang yang pengen aku ceritain ke semua orang.

Dan anehnya...

semakin aku kenal kamu,

semakin aku suka.`;
}

if(type==="bugs"){
content=`BUG REPORT

Bug #001
Terlalu cuek.

Bug #002
Suka bikin aku kesel.

Bug #003
Kadang lebih bocil daripada aku.

Bug #004
Kalau udah kangen susah di-uninstall.

Status:
Won't Fix ❤️`;
}

if(type==="thoughts"){
content=`Random thought:

Kalau ada tombol undo,

aku nggak akan undo pertemuan kita.

Karena dari banyak hal yang terjadi tahun ini,

aku tetap bakal milih kenal kamu lagi.`;
}

if(type==="untung"){
content=`Aku sering mikir.

Untung ya aku ketemu kamu.

Padahal kita baru kenal beberapa bulan.

Tapi rasanya aku belajar banyak hal
yang sebelumnya nggak pernah aku dapetin.

Dan dari semua orang yang bisa hadir
di hidup aku,

aku seneng yang datang adalah kamu.`;
}

document.getElementById("file-content").innerText = content;
document.getElementById("modal").classList.remove("hidden");
}

function openSecret(){

const password = prompt("Enter password:");

if(password === "wishlist"){
document.getElementById("file-content").innerText =
`Dari semua hal yang bisa aku wish,

aku tetap pilih kamu.

Aku nggak tahu hubungan kita nanti bakal sejauh apa.

Tapi untuk hari ini...

aku bersyukur banget karena punya kamu.

I just want you. ❤️

- Jessica`;
document.getElementById("modal").classList.remove("hidden");
}else{
alert("Access denied.");
}
}

function closeModal(){
document.getElementById("modal").classList.add("hidden");
}

document.addEventListener("keydown", function(event){
if(event.key === "Escape"){
closeModal();
}
});
