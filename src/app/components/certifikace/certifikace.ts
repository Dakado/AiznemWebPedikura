import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PdfViewerModule } from 'ng2-pdf-viewer';

@Component({
  selector: 'app-certifikace',
  standalone: true,
  imports: [CommonModule, PdfViewerModule],
  templateUrl: './certifikace.html',
  styleUrls: ['./certifikace.css']
})
export class CertifikaceComponent {
  certifikaty = [
    { title: 'Manikérka', file: '/img/cert/Certifikat - Manikérka.pdf' },
    { title: 'Nail Art', file: '/img/cert/Certifikat - Nail Art.pdf' },
    { title: 'Pedikérka', file: '/img/cert/Certifikat - Pedikérka.pdf' },
    { title: 'Protetika nehtů', file: '/img/cert/Certifikat - Protetika nehtu.pdf' },
    { title: 'Zarostlý nehet', file: '/img/cert/Certifikat - zarostly nehet.pdf' },
    { title: 'Nehtová modeláž', file: '/img/cert/Certifikát - Nehtová modeláž.pdf' }
  ];
}
