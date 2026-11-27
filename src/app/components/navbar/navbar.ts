import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  closeMenu() {
    const navCollapse = document.getElementById('navbarNav');
    const menuButton = document.querySelector('.custom-toggler') as HTMLElement;

    if (navCollapse && navCollapse.classList.contains('show') && menuButton) {
      menuButton.click();
    }
  }
}
