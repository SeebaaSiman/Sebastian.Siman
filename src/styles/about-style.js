import styled from "styled-components";

// el scroll lo maneja useOppositeScroll
export const ScrollContainerStyle = styled.div`
  position: relative;
  width: 100vw;
  height: 90dvh;
  overflow: hidden;
  touch-action: none;
  display: flex;
`;
export const AboutColumnsContent = styled.div`
  will-change: transform;
  width: 50vw;
  height: calc(var(--section-h, 100vh) * 3); /* tres secciones */
  display: flex;
  flex-direction: column;
  position: relative;
  transition: transform 0.3s ease-out;
`;
export const AboutSections = styled.div`
  width: 100%;
  height: var(--section-h, 100vh);
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 2rem;
  font-weight: bold;
  background: ${(props) => props.theme.body};

  img {
    height: 100%;
    width: 100%;
    object-fit: cover;
  }
  p {
    width: 98%;
    height: 100%;
    padding: 4px;
    display: flex;
    place-items: center;
    font-size: 1.3rem;
    color: ${(props) => props.theme.text};
    font-family: "Zodiak", sans-serif;
    user-select: text;
    &:first-letter {
      font-weight: bold;
    }
  }
`;
