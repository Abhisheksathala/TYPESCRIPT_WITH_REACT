import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState<number>(0);

  return <>{count}</>;
}

// idel,loading,success,error

type LoadingState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: string }
  | { status: 'error'; message: string };

type user = {
  name: string;
};

export function Loader() {
  const [state, setState] = useState<LoadingState>({
    status: 'idle',
  });

  const [user, setUser] = useState<user | null>(null);

  const n = () => {
    try {
      setState({ status: 'idle' });
      // api endpot clikced
      setState({ status: 'loading' });
      // api suxess
      setState({
        status: 'success',
        data: 'asda',
      });
    } catch (error) {
      setState({
        status: 'error',
        message: error instanceof Error ? error.message : String(error),
      });
      console.log(error);
    }
  };

  return (
    <>
      <div> loading....</div>
    </>
  );
}
