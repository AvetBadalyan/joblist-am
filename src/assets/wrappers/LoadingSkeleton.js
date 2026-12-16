import styled, { keyframes } from "styled-components";

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

export const SkeletonBase = styled.div`
  animation: ${pulse} 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  background: var(--grey-200);
  border-radius: var(--radius-lg);
`;

export const JobCardSkeletonWrapper = styled.div`
  background: var(--white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-2);
  padding: var(--space-6);
  margin-bottom: var(--space-4);

  .skeleton-header {
    display: flex;
    align-items: center;
    gap: var(--space-4);
    margin-bottom: var(--space-4);
  }

  /* Placeholder sizes mirror JobCard: 4.8rem icon, title/company lines,
     meta pills and the footer row. */
  .skeleton-icon {
    width: 4.8rem;
    height: 4.8rem;
    flex-shrink: 0;
  }

  .skeleton-title-group {
    flex: 1;
    display: grid;
    gap: var(--space-2);
  }

  .skeleton-title {
    height: 1.6rem;
    width: 70%;
  }

  .skeleton-subtitle {
    height: 1.2rem;
    width: 45%;
  }

  .skeleton-info-grid {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    margin-bottom: var(--space-4);
  }

  .skeleton-info-item,
  .skeleton-badge {
    height: 2.8rem;
    width: 8rem;
    border-radius: var(--radius-full);
  }

  .skeleton-footer {
    display: flex;
    gap: var(--space-3);
    padding-top: var(--space-4);
    border-top: 1px solid var(--grey-100);
  }

  .skeleton-btn {
    height: 1.4rem;
    width: 10rem;
  }
`;

export const StatCardSkeletonWrapper = styled.div`
  background: var(--white);
  border-radius: var(--radius-lg);
  border-bottom: var(--border-accent-w) solid var(--grey-200);
  padding: var(--space-8);

  .skeleton-stat-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .skeleton-count {
    width: 6rem;
    height: 4.8rem;
  }

  .skeleton-stat-icon {
    width: 6rem;
    height: 6rem;
    border-radius: var(--radius-lg);
  }

  .skeleton-stat-title {
    height: 1.6rem;
    width: 80%;
    margin-top: var(--space-4);
  }
`;
