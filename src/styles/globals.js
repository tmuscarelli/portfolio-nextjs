import { createGlobalStyle } from 'styled-components';
import { normalize } from 'styled-normalize';

const GlobalStyles = createGlobalStyle
`
  ${normalize};

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  html {
    font-size: 62.5%;
    scroll-behavior: smooth;

  }
  body {
    font-family: ${props => props.theme.fonts.main};
    font-size: 1.6rem;
    background: ${props => props.theme.colors.background1};
    color: ${props => props.theme.colors.primary1};
    cursor: default;

  }
  h1,h2,h3,h4,h5,h6,button {
    font-family: ${props => props.theme.fonts.title};
  }
  a {
    text-decoration: none;
  }
  li{
    list-style: none;
  }

  /* SoundCloud track styling */
  .tracks-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(410px, 1fr));
    gap: 1rem; /* spacing between tracks */
  }

  .track iframe {
    width: 400px; /* fill column */
    height: 120px; /* functional height to show controls */
    border: none;
    border-radius: 4px;
  }

.tracks-carousel {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
  scroll-snap-type: x mandatory;
}

.carousel-track {
  flex: 0 0 auto;
  width: 400px;
  scroll-snap-align: start;
}

.track-title {
  font-size: 12px;
  margin: 0 0 0.25rem 0;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

  @media (max-width: 600px) {
    .track iframe {
      height: 100px; /* slightly shorter on phones */
    }
  }


`;

export default GlobalStyles;
