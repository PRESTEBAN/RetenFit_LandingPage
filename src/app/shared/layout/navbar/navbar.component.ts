import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactInfo, ContactInfoMock } from '../../../core/mocks/contact-info.mock';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  contact: ContactInfo = ContactInfoMock.contactInfo;

  get whatsappUrl(): string {
    const text = encodeURIComponent(this.contact.gymWhatsappMessage);
    return `https://wa.me/${this.contact.whatsappNumber}?text=${text}`;
  }
}