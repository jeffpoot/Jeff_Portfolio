const inPages = location.pathname.includes('/pages/');
const root = inPages ? '../' : './';
const links = [['index.html','Home'],['pages/quizzes.html','Quizzes'],['pages/laboratory.html','Activities'],['pages/exam.html','Final Project']];
const current = location.pathname.split('/').pop() || 'index.html';
const nav = document.querySelector('#navbar-container');
nav.innerHTML = `<nav class="navbar" aria-label="Main navigation"><ul>${links.map(([path,label])=>`<li><a href="${root+path}"${path.split('/').pop()===current?' class="active" aria-current="page"':''}>${label}</a></li>`).join('')}</ul></nav>`;
