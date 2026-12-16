import styled from "styled-components";

const Wrapper = styled.article`
  background: var(--white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-2);
  transition: var(--transition);
  overflow: hidden;

  &:hover {
    box-shadow: var(--shadow-3);
  }

  .applicant-header {
    padding: var(--space-6);
    border-bottom: 1px solid var(--grey-100);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-4);
  }

  .avatar {
    width: 5rem;
    height: 5rem;
    display: grid;
    place-items: center;
    background: var(--primary-100);
    border-radius: var(--radius-full);
    font-size: var(--fs-lg);
    font-weight: 600;
    text-transform: uppercase;
    color: var(--primary-600);

    @media (max-width: 575.98px) {
      width: 4.4rem;
      height: 4.4rem;
      font-size: var(--fs-lg);
    }
  }

  .status-wrapper {
    flex-shrink: 0;
  }
  .applicant-info {
    flex: 1 1 14rem;
    min-width: 0;

    h2 {
      margin: 0 0 var(--space-1) 0;
      font-family: var(--font-body);
      font-size: var(--fs-base);
      letter-spacing: 0;
      color: var(--grey-900);
    }

    .email {
      margin: 0;
      color: var(--grey-500);
      font-size: var(--fs-sm);
      letter-spacing: var(--letterSpacing);
      overflow-wrap: anywhere;
    }
  }

  .applicant-content {
    padding: var(--space-6);
  }

  .applicant-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-4);
    margin-bottom: var(--space-4);
  }

  .meta-item {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    font-size: var(--fs-sm);
    color: var(--grey-600);
    overflow-wrap: anywhere;

    svg {
      color: var(--grey-400);
      font-size: var(--fs-base);
      flex-shrink: 0;
    }
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
  }
  .view-cover-letter-btn,
  .view-resume-btn {
    display: inline-flex;
    min-height: 3.6rem;
    text-decoration: none;
    align-items: center;
    gap: var(--space-2);
    background: var(--primary-50);
    color: var(--primary-600);
    padding: var(--space-2) var(--space-4);
    border-radius: var(--radius-lg);
    font-size: var(--fs-sm);
    font-weight: 500;
    letter-spacing: var(--letterSpacing);
    cursor: pointer;
    border: none;
    transition: var(--transition);

    svg {
      font-size: var(--fs-base);
    }
  }

  .view-cover-letter-btn:hover,
  .view-resume-btn:hover {
    background: var(--primary-100);
    color: var(--primary-700);
  }

  .cover-letter-section {
    margin-top: var(--space-4);
    padding-top: var(--space-4);
    border-top: 1px solid var(--grey-100);
  }

  .cover-letter-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: var(--space-3);

    h3 {
      margin: 0;
      font-size: var(--fs-sm);
      color: var(--grey-700);
    }

    .close-btn {
      background: transparent;
      border: none;
      cursor: pointer;
      padding: var(--space-2);
      color: var(--grey-500);
      border-radius: var(--radius-lg);
      transition: var(--transition);
      min-width: 4.4rem;
      min-height: 4.4rem;
      display: flex;
      align-items: center;
      justify-content: center;

      svg {
        font-size: var(--fs-lg);
      }
    }

    .close-btn:hover {
      background: var(--grey-100);
      color: var(--grey-700);
    }
  }

  .cover-letter-text {
    color: var(--grey-600);
    line-height: var(--lh-body);
    font-size: var(--fs-sm);
    margin: 0;
    white-space: pre-wrap;
  }
`;

export default Wrapper;
