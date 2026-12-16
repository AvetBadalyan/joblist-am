import styled from "styled-components";

const Wrapper = styled.nav`
  height: var(--nav-height);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--white);
  box-shadow: var(--shadow-1);
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);

  /* Skip link: off-screen until focused, then reveals above the nav so
     keyboard users can jump straight to #main-content. */
  .skip-link {
    position: absolute;
    top: var(--space-2);
    left: var(--space-2);
    z-index: var(--z-nav-dropdown);
    padding: var(--space-2) var(--space-4);
    background: var(--primary-600);
    color: var(--white);
    border-radius: var(--radius-lg);
    font-size: var(--fs-sm);
    font-weight: 600;
    box-shadow: var(--shadow-2);
    transform: translateY(-150%);
    transition: transform var(--transition-fast);
  }

  .skip-link:focus-visible {
    transform: translateY(0);
    outline: 2px solid var(--white);
    outline-offset: 2px;
  }

  /* Match .dashboard-page container: same max-width and side padding so the
     nav (logo / actions) lines up with the page content below it. */
  /* Same container geometry as page sections (see .container in index.css)
     so the logo and actions align with the content below on every width. */
  .nav-center {
    position: relative;
    width: 100%;
    max-width: var(--max-width);
    margin: 0 auto;
    padding: 0 var(--container-padding);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
  }

  .logo {
    height: calc(var(--nav-height) - var(--space-4));
  }

  /* Hamburger toggle: mobile only */
  .menu-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 4.4rem;
    height: 4.4rem;
    background: transparent;
    border: none;
    cursor: pointer;
    color: var(--grey-700);
    font-size: var(--fs-xl);
    border-radius: var(--radius-lg);
    transition: var(--transition);

    &:hover {
      background: var(--grey-100);
    }
  }

  /* Backdrop scrim behind the mobile menu (mobile only) */
  .nav-scrim {
    position: fixed;
    inset: var(--nav-height) 0 0;
    background: var(--overlay);
    border: none;
    cursor: pointer;
    z-index: var(--z-scrim);
    animation: nav-fade-in var(--transition-fast);
  }

  @keyframes nav-fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  /* Mobile: links collapse into a dropdown panel below the navbar */
  .nav-links {
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: var(--space-2);
    position: absolute;
    top: var(--nav-height);
    left: 0;
    right: 0;
    z-index: var(--z-nav-links);
    background: var(--white);
    padding: var(--space-4);
    box-shadow: var(--shadow-3);
    border-top: 1px solid var(--grey-100);
  }

  .nav-links.open {
    display: flex;
  }

  .nav-link {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 4.4rem;
    padding: var(--space-2) var(--space-4);
    color: var(--grey-600);
    font-size: var(--fs-sm);
    letter-spacing: var(--letterSpacing);
    text-transform: capitalize;
    border-radius: var(--radius-lg);
    transition: var(--transition);

    &:hover {
      color: var(--primary-500);
    }
  }

  /* Active route: filled pill so the current page reads clearly */
  .nav-link.active {
    color: var(--primary-600);
    background: var(--primary-50);
    font-weight: 600;
  }

  .nav-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 4.4rem;
    padding: var(--space-2) var(--space-4);
    font-size: var(--fs-sm);
    text-decoration: none;
    box-shadow: var(--shadow-2);
  }

  /* User menu (logged-in): button that toggles a logout dropdown */
  .user-menu {
    position: relative;
  }

  .user-btn {
    gap: var(--space-2);
    width: 100%;
  }

  .user-name {
    text-transform: capitalize;
  }

  .dropdown {
    display: none;
    margin-top: var(--space-2);
  }

  .dropdown.show {
    display: block;
  }

  .dropdown-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 4.4rem;
    padding: var(--space-2) var(--space-4);
    background: var(--grey-100);
    color: var(--grey-700);
    border: none;
    border-radius: var(--radius-lg);
    cursor: pointer;
    text-transform: capitalize;
    letter-spacing: var(--letterSpacing);
    transition: var(--transition);

    &:hover {
      background: var(--red-light);
      color: var(--red-dark);
    }
  }

  /* Desktop (>=1024px): show inline links, hide the toggle and scrim.
     Below this the candidate link set does not fit on one line. */
  @media (min-width: 1024px) {
    .menu-toggle,
    .nav-scrim {
      display: none;
    }

    .nav-links {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: var(--space-2);
      position: static;
      padding: 0;
      background: transparent;
      box-shadow: none;
      border-top: none;
      white-space: nowrap;
    }

    .user-btn {
      width: auto;
    }

    /* Float the logout dropdown below the user button instead of pushing
       the row, so the header height never changes */
    .dropdown {
      position: absolute;
      top: calc(100% + var(--space-2));
      right: 0;
      min-width: 16rem;
      margin-top: 0;
      padding: var(--space-2);
      background: var(--white);
      box-shadow: var(--shadow-3);
      border: 1px solid var(--grey-100);
      border-radius: var(--radius-lg);
      z-index: var(--z-nav-dropdown);
    }
  }
`;

export default Wrapper;
