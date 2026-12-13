import { IconButton } from '../IconButton';

type Props = {
  onClick: () => void;
  label: string;
};

export function BackButton({ onClick, label }: Props) {
  return <IconButton icon="back" label={label} onClick={onClick} />;
}
