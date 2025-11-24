import { el, setChildren } from 'redom';

const header = el('header', { class: 'page-header' }, [
	el('div', { class: 'page-header-text' }, 'Добро пожаловать в '),
	el('img', { class: 'page-header-logo', src: logo }),
]);

setChildren(window.document.body, [header]);