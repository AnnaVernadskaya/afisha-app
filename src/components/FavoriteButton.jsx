import { useState } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';

function FavoriteButton({ id, title, isFavorite, onToggleFavorite }) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  function handleClick() {
    if (isFavorite) {
      setConfirmOpen(true);
    } else {
      onToggleFavorite(id, isFavorite);
    }
  }

  function handleConfirm() {
    onToggleFavorite(id, isFavorite);
    setConfirmOpen(false);
  }

  return (
    <>
      <Button
        variant={isFavorite ? 'outlined' : 'contained'}
        color="secondary"
        onClick={handleClick}
        aria-label={`${isFavorite ? 'Убрать из избранного' : 'В избранное'}: ${title}`}
      >
        {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </Button>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Убрать из избранного?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            «{title}» будет удалено из списка избранного.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Отмена</Button>
          <Button onClick={handleConfirm} variant="contained" color="error">
            Да
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default FavoriteButton;
