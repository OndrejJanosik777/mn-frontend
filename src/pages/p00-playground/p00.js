import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from '../../app/features/counterSlice.js';
import useContact from '../../app/features/useContact';

import main_png from '../p00-playground/assets/main.webp';
import './p00.scss';

const P00_PLAYGROUND = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const { send, sending, notice } = useContact();

  function sendTest() {
    send({
      name: 'Testbereich',
      email: 'ondrej.janosik@gmail.com',
      message: 'Testnachricht aus dem Testbereich von Medicina Naturalis.',
    });
  }

  return (
    <div className="p00-playground">
        <section className="mail-test">
          <button type="button" disabled={sending} onClick={sendTest}>
            {sending ? 'Wird gesendet …' : 'Test-E-Mail senden'}
          </button>
          <span role="status">{notice}</span>
        </section>
        <img style={{ width: '100%', height: 'auto' }} src={main_png} alt="" />
        <h1 style={{ textAlign: 'center' }}>... Ich liebe dich :* ...</h1>
        <h3 style={{ textAlign: 'center' }}>... ich arbeite an deiner Website ;) ...</h3>

        <div className="p00-lower-container">
          <div className="p00-button" onClick={() => dispatch(increment())}>
            Erhöhen
          </div>
          <div>
            Zählerstand: {count}
            </div>
          <div className="p00-button" onClick={() => dispatch(decrement())}>
            Verringern
          </div>
        </div>
    </div>

    );  
}

export default P00_PLAYGROUND;
