import styled from "styled-components";

const Wrapper = styled.section`
  width: 100%;

  .back-link {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    min-height: 2.4rem;
    color: var(--primary-500);
    text-decoration: none;
    font-size: var(--fs-sm);
    font-weight: 500;
    letter-spacing: var(--letterSpacing);
    margin-bottom: var(--space-4);
    transition: var(--transition);

    &:hover {
      color: var(--primary-700);
    }

    svg {
      font-size: var(--fs-base);
    }
  }

  .page-title {
    font-size: var(--fs-2xl);
    margin: 0 0 var(--space-2) 0;
    color: var(--grey-900);
  }

  .job-info {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2) var(--space-6);
    color: var(--grey-600);
    font-size: var(--fs-sm);

    .info-item {
      display: flex;
      align-items: center;
      gap: var(--space-2);

      svg {
        color: var(--grey-400);
        font-size: var(--fs-base);
      }
    }
  }

  .applicants-count {
    margin: 0 0 var(--space-6) 0;
    color: var(--grey-600);
    font-size: var(--fs-base);
    letter-spacing: var(--letterSpacing);
  }

  .applicants-list {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  @media (max-width: 575.98px) {
    .page-title {
      font-size: var(--fs-xl);
    }
  }
`;

export default Wrapper;
