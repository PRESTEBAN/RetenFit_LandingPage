import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive} from '@angular/router';
import { ContactInfo, ContactInfoMock } from '../../../core/mocks/contact-info.mock';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  contact: ContactInfo = ContactInfoMock.contactInfo;

  get whatsappUrl(): String {
    const text = encodeURIComponent(this.contact.gymWhatsappMessage);
    return 'https://wa.me/${this.contact.whatsappNumber}?text=${text}'
  }
}