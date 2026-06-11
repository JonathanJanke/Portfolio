import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

  changeLang(lang:string){
    let lang_en = document.getElementById("lang-en");
    let lang_de = document.getElementById("lang-de");

    if(lang == "en"){
      lang_en?.classList.toggle('active');
      lang_de?.classList.toggle('active');
    }else{
      lang_de?.classList.toggle('active');
      lang_en?.classList.toggle('active');
    }
    
  }

}
