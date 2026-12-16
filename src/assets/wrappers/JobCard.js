import styled from "styled-components";

const Wrapper = styled.article`
  background: var(--white);
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-card);
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
  border: 1px solid var(--grey-100);

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 0.4rem;
    background: var(--gradient-accent);
    opacity: 0;
    transition: var(--transition);
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-card-hover);
    border-color: var(--primary-200);

    &::before {
      opacity: 1;
    }
  }

  .card-link {
    text-decoration: none;
    color: inherit;
    display: block;
  }

  header {
    padding: var(--space-6);
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: center;
    gap: var(--space-3);
    /* Leave room for the absolutely-positioned bookmark button */
    padding-right: calc(var(--space-6) + 4.4rem);
  }

  .company-icon {
    width: 4.8rem;
    height: 4.8rem;
    display: grid;
    place-items: center;
    background: var(--gradient-accent);
    border-radius: var(--radius-lg);
    font-size: var(--fs-base);
    font-weight: 700;
    text-transform: uppercase;
    color: var(--white);
    box-shadow: var(--shadow-2);
  }

  .header-info {
    min-width: 0;

    h3 {
      margin: 0 0 var(--space-1) 0;
      font-size: var(--fs-sm);
      font-weight: 700;
      color: var(--grey-900);
      line-height: var(--lh-snug);
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }

    p {
      margin: 0;
      color: var(--grey-500);
      font-size: var(--fs-sm);
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  .bookmark-btn {
    position: absolute;
    top: var(--space-4);
    right: var(--space-4);
    z-index: 1;
    background: var(--grey-100);
    border: none;
    cursor: pointer;
    padding: var(--space-2);
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-full);
    transition: var(--transition);
    width: 4.4rem;
    height: 4.4rem;
    flex-shrink: 0;

    &:hover {
      background: var(--primary-100);
      transform: scale(1.05);
    }

    svg {
      font-size: var(--fs-base);
      color: var(--grey-400);
      transition: var(--transition);
    }

    &.saved {
      background: var(--primary-100);

      svg {
        color: var(--primary-500);
      }
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  .content {
    padding: 0 var(--space-6) var(--space-6);
  }

  .job-details {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-2);
    margin-bottom: var(--space-4);
  }

  /* Row 1: location + job type share a line (wrap only on very narrow cards) */
  .detail-row {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }

  .detail-item {
    display: inline-flex;
    align-items: center;
    gap: var(--space-1);
    font-size: var(--fs-sm);
    color: var(--grey-600);
    background: var(--grey-50);
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius-full);

    svg {
      color: var(--grey-400);
      font-size: var(--fs-sm);
    }
  }

  .job-type {
    display: inline-flex;
    align-items: center;
    padding: var(--space-1) var(--space-3);
    border-radius: var(--radius-full);
    font-size: var(--fs-sm);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: var(--tracking-wide);
  }

  .job-type.full-time {
    background: var(--job-fulltime-bg);
    color: var(--job-fulltime-text);
  }

  .job-type.part-time {
    background: var(--job-parttime-bg);
    color: var(--job-parttime-text);
  }

  .job-type.remote {
    background: var(--job-remote-bg);
    color: var(--job-remote-text);
  }

  .job-type.internship {
    background: var(--job-internship-bg);
    color: var(--job-internship-text);
  }

  .salary {
    display: inline-flex;
    align-items: center;
    gap: var(--space-1);
    color: var(--green-dark);
    font-weight: 700;
    font-size: var(--fs-sm);
    background: var(--green-light);
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius-full);
  }

  .posted-date {
    font-size: var(--fs-sm);
    color: var(--grey-500);
    padding-top: var(--space-3);
    border-top: 1px solid var(--grey-100);
    font-weight: 500;
  }

  @media (min-width: 576px) {
    header {
      padding: var(--space-6);
      padding-right: calc(var(--space-6) + 4.4rem);
      gap: var(--space-4);
    }

    .company-icon {
      width: 5.6rem;
      height: 5.6rem;
      font-size: var(--fs-lg);
      border-radius: var(--radius-lg);
    }

    .header-info {
      h3 {
        font-size: var(--fs-lg);
      }

      p {
        font-size: var(--fs-sm);
      }
    }

    .bookmark-btn svg {
      font-size: var(--fs-lg);
    }

    .content {
      padding: 0 var(--space-6) var(--space-6);
    }

    .job-details {
      gap: var(--space-3);
    }

    .detail-row {
      gap: var(--space-3);
    }

    .detail-item {
      font-size: var(--fs-sm);
      gap: var(--space-2);
      padding: var(--space-2) var(--space-3);

      svg {
        font-size: var(--fs-sm);
      }
    }

    .job-type {
      font-size: var(--fs-sm);
      padding: var(--space-2) var(--space-4);
    }

    .salary {
      font-size: var(--fs-sm);
      gap: var(--space-2);
      padding: var(--space-2) var(--space-3);
    }

    .posted-date {
      padding-top: var(--space-4);
    }
  }
`;

export default Wrapper;
