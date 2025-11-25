type GreetProps = {
  name?: string;
  shout?: string;
};

export function Greet({ name = 'noname', shout = 'noshout' }: GreetProps) {
  return (
    <>
      <div>
        <p>{name}</p>
        <p>{shout}</p>
      </div>
    </>
  );
}

export function GreetB(props: GreetProps) {
  const { name = 'guest', shout } = props;

  return (
    <>
      <Greet name={name} shout={shout} />
    </>
  );
}
