import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import styled from "styled-components";

const Button = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  padding: var(--space-2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) =>
    props.$isSaved ? "var(--primary-500)" : "var(--grey-400)"};
  transition: var(--transition);
  border-radius: var(--radius-lg);
  min-width: 4.4rem;
  min-height: 4.4rem;

  &:hover:not(:disabled) {
    color: var(--primary-500);
    background: var(--grey-50);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  svg {
    font-size: var(--fs-lg);
  }
`;

const BookmarkButton = ({ isSaved, onClick, disabled = false }) => {
  return (
    <Button
      type="button"
      onClick={onClick}
      disabled={disabled}
      $isSaved={isSaved}
      aria-label={isSaved ? "Remove from saved jobs" : "Save job"}
      title={isSaved ? "Remove from saved jobs" : "Save job"}
    >
      {isSaved ? <FaBookmark /> : <FaRegBookmark />}
    </Button>
  );
};

export default BookmarkButton;
