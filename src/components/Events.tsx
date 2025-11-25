import React, {
  type ChangeEvent,
  type MouseEvent,
  type KeyboardEvent,
  type FormEvent,
} from 'react';

const Events = () => {
  // form handling
  function handlingfrom(event: ChangeEvent<HTMLInputElement>) {
    event.preventDefault();
  }
  //button click event
  function button(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
  }
  // keyboard event
  function keyboard(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'enter') {
      // do somthing
    }
  }

  // handling from element
  function handlingform(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  // select component handle

  function selectcomponenthandle(event: ChangeEvent<HTMLSelectElement>) {}

  return <div></div>;
};

export default Events;
