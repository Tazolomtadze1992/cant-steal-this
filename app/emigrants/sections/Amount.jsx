'use client';

// A field for whole money, grouped while typing (60 000). The caret stays after the digit it was on.
import { useLayoutEffect, useRef } from 'react';
import Field, { FieldBox } from '../../../components/Field';
import { ka } from './loans-data.mjs';

// `error` and `wrong` as in Field.jsx; the rest goes to the input.
export default function Amount({ label, symbol, value, onChange, error, wrong, ...rest }) {
  const input = useRef(null), caret = useRef(null);
  useLayoutEffect(() => {
    if (caret.current == null) return;
    const text = input.current.value;
    let at = 0;
    for (let left = caret.current; left > 0 && at < text.length; at++) if (/\d/.test(text[at])) left--;
    input.current.setSelectionRange(at, at);
    caret.current = null;
  });
  return <Field label={label} error={error} wrong={wrong}>{described => <FieldBox large after={symbol}>
    <input ref={input} inputMode="numeric" autoComplete="off" value={value ? ka(value) : ''} placeholder="0" {...described} {...rest}
      onChange={e => {
        const { value: text, selectionStart } = e.target;
        caret.current = text.slice(0, selectionStart).replace(/\D/g, '').length;
        // A pasted 1,000.50 loses its tetri, not its point.
        onChange(Number(text.replace(/[.,]\d{1,2}$/, '').replace(/\D/g, '').slice(0, 8)));
      }} />
  </FieldBox>}</Field>;
}
