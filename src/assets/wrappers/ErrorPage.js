import styled from "styled-components";

const Wrapper = styled.main`
  min-height: 100vh;
  min-height: 100dvh;
  display: grid;
  place-items: center;
  text-align: center;
  padding: var(--space-6);
  background: linear-gradient(180deg, var(--grey-50) 0%, var(--white) 100%);

  img {
    width: 100%;
    max-width: 40rem;
    display: block;
    margin-bottom: var(--space-8);
  }

  h1 {
    margin-bottom: var(--space-2);
    font-size: var(--fs-xl);
    font-weight: 700;
    color: var(--grey-900);
  }

  p {
    margin-top: 0;
    margin-bottom: var(--space-6);
    color: var(--grey-500);
    max-width: 50rem;
    font-size: var(--fs-base);
  }

  a {
    display: inline-flex;
    align-items: center;
    min-height: 2.4rem;
    color: var(--primary-600);
    text-decoration: none;
    font-weight: 600;
    transition: var(--transition);

    &:hover {
      color: var(--primary-700);
      text-decoration: underline;
    }
  }

  @media (min-width: 768px) {
    padding: var(--space-8);

    img {
      max-width: 50rem;
    }

    h1 {
      font-size: var(--fs-2xl);
    }
  }
`;

export default Wrapper;
