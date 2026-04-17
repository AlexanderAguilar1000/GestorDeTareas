import { Component } from '@angular/core';

import { Navbar } from '../../../components/navbar/navbar';

@Component({
  selector: 'app-inicio.component',
  imports: [Navbar],
  templateUrl: './inicio.component.html',
 
})
export default class InicioComponent {

  username: string | null = '';

  ngOnInit() {
    this.username = localStorage.getItem('firstname'); // o combinar firstname+lastname
  }
}
