function openTab(tabId, event) {
     
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    document.querySelectorAll('.tabs-button').forEach(btn => {
        btn.classList.remove('active');
    });
 
    document.getElementById(tabId).classList.add('active');
 
    event.currentTarget.classList.add('active');
}
 
window.onload = function () {
    document.getElementById('tab-content').classList.add('active');
    document.querySelectorAll('.tabs-button')[0].classList.add('active');
};






// function openTab(id, e) {
//   document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
//   document.querySelectorAll('.tabs-button').forEach(btn => btn.classList.remove('active'));
//   document.getElementById(id).classList.add('active');
//   e.currentTarget.classList.add('active');
// }

// window.onload = () => {
//   openTab('tab-content', { currentTarget: document.querySelector('.tabs-button') });
// };
