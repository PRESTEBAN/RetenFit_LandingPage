import { HeroDataMock } from './hero-data.mock';

describe('HeroDataMock', () => {
  it('should create an instance', () => {
    expect(new HeroDataMock()).toBeTruthy();
  });
});
