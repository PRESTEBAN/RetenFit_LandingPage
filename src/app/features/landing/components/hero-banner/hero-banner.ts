import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroData, HeroDataMock } from '../../../../core/mocks/hero-data.mock';

@Component({
  selector: 'app-hero-banner',
  imports: [RouterLink],
  templateUrl: './hero-banner.html',
  styleUrl: './hero-banner.css',
})
export class HeroBanner {
  protected readonly hero: HeroData = HeroDataMock.heroData;
  protected readonly backgroundImage = `url('${this.hero.backgroundImage}')`;
}
