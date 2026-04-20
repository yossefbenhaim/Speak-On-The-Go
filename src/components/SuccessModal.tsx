import { SUCCESS_MODAL } from '../i18n';

interface Props {
  open: boolean;
  code: string;
  onClose: () => void;
}

export function SuccessModal({ open, code, onClose }: Props) {
  return (
    <div className={`modal-backdrop ${open ? 'open' : ''}`}>
      <div className="modal">
        <div className="modal-stamp">{SUCCESS_MODAL.stamp}</div>
        <h3>{SUCCESS_MODAL.h}</h3>
        <p>{SUCCESS_MODAL.p}</p>
        <div className="modal-code">{code}</div>
        <button className="btn btn-block" onClick={onClose}>
          {SUCCESS_MODAL.close}
        </button>
      </div>
    </div>
  );
}
