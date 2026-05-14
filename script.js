'use strict';

const WA_NUMBER = '+77052242422';
let currentLang = 'ru';

document.addEventListener('DOMContentLoaded', () => {
  renderAll();
});

function renderAll() {
  document.documentElement.lang = currentLang;
  renderNavbar();
  renderHero();
  renderAdvantages();
  renderCatalog();
  renderCalculator();
  renderBooking();
  renderContact();
  renderFooter();
}

function renderNavbar() {}
function renderHero() {}
function renderAdvantages() {}
function renderCatalog() {}
function renderCalculator() {}
function renderBooking() {}
function renderContact() {}
function renderFooter() {}
