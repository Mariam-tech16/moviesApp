let nav = document.getElementById('mynav');
let anchors = document.getElementById('anchors')
window.onscroll = function () {
    if (document.body.scrollTop >= 200 || document.documentElement.scrollTop >= 100) {
        nav.classList.add("bg-white");
        nav.classList.remove("bg-transparent");
        anchors.classList.add("text-black")
        anchors.classList.remove("text-white")
    }
    else {
        nav.classList.add("bg-transparent");
        nav.classList.remove("bg-white ");
        anchors.classList.add("text-white")
        anchors.classList.remove("text-black")
    }
};
