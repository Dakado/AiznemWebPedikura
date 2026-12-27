import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

type ServiceItem = {
  name: string;
  price: string;
  duration?: string;
  description?: string;
  labelClass?: string;
};

@Component({
  selector: 'app-cenik',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cenik.component.html'
})
export class CenikComponent {
  pedikura: ServiceItem[] = [
    {
      name: 'Základní (bezproblémové nohy)',
      price: '650 Kč',
      duration: '45–60 min',
      description: 'Dezinfekce, úprava nehtů a valů, šetrné odstranění zrohovatělé kůže a otlaků přístrojem, pečující krém a závěrečná masáž. Vhodné pro diabetiky.'
    },
    {
      name: 'Odborná (problematické nohy)',
      price: '750 Kč',
      duration: '60–75 min',
      description: 'Dezinfekce, úprava nehtů a valů, ošetření zarostlých či ztluštělých nehtů, prasklin a kuřích ok pomocí podologického přístroje, krém a masáž. Vhodné pro diabetiky.'
    },
    {
      name: 'Kombinovaná pedikúra',
      price: '750 Kč',
      duration: '60 min',
      description: 'Spojení mokré metody (lázeň, skalpel) a přístrojové metody (dobroušení, úprava nehtů)'
    },
    {
      name: 'SPA pedikúra',
      price: '850 Kč',
      duration: '90 min',
      description: 'Kompletní základní pedikúra rozšířená o peeling, vyživující parafínový zábal a prodlouženou relaxační masáž chodidel.'
    },
    {
      name: 'Kombinovaná SPA',
      price: '950 Kč',
      duration: '90 min',
      description: 'Spojení mokré metody (lázeň, skalpel) a přístrojové metody (dobroušení, úprava nehtů), peeling, parafínový zábal a masáž.'
    }
  ];

  manikura: ServiceItem[] = [
    {
      name: 'Základní manikúra',
      price: '350 Kč',
      description: 'Úprava nehtů a kůžiček, aplikace výživného oleje a krému'
    },
    {
      name: 'Manikúra + Gel lak',
      price: '470 Kč',
      description: 'Úprava nehtů s aplikací odolného gel-laku pro dlouhotrvající lesk, olej a krém'
    },
    {
      name: 'Manikúra + Klasický lak',
      price: '450 Kč',
      description: 'Úprava nehtů zakončená lakováním tradičním lakem'
    },
    {
      name: 'Nehtová modeláž - potažení přírodního nehtu gelem',
      price: '650 Kč'
    },
    {
      name: 'P-Shine + manikúra',
      price: '650 Kč',
      description: 'Japonská regenerační kúra s včelím voskem – hloubková výživa pro ženy i muže'
    },
    {
      name: 'SPA základní manikúra',
      price: '550 Kč',
      duration: '90 min',
      description: 'Úprava nehtů, peeling, parafínový zábal a relaxační masáž rukou'
    },
    {
      name: 'Odstranění gelu (samostatně bez manikúry)',
      price: '250 Kč'
    }
  ];

  individualServices: ServiceItem[] = [
    {
      name: 'Lakování klasické / Gel-lak',
      price: '100 Kč / 120Kč',
      labelClass: 'small'
    },
    {
      name: 'Ošetření zarostlého nehtu tamponádou/ sulci protectorem (samostatně bez pedikúry)',
      price: '300 Kč',
      labelClass: 'small'
    },
    {
      name: 'Ošetření zarostlého či zdeformovaného nehtu rovnátkem',
      price: '650 Kč',
      labelClass: 'small'
    },
    {
      name: 'Odstranění rovnátka',
      price: '300 Kč',
      labelClass: 'small'
    },
    {
      name: 'Ošetření kuřího oka / prasklin',
      price: '50 Kč/ks',
      labelClass: 'small'
    },
    {
      name: 'Nehtová protetika (náhrada nehtu)',
      price: '400 až 600 Kč',
      labelClass: 'small'
    },
    {
      name: 'Parafínový zábal za studena',
      price: '100 Kč',
      labelClass: 'small'
    },
    {
      name: 'Prodloužená masáž chodidel (15 min)',
      price: '150 Kč',
      labelClass: 'small'
    }
  ];
}
