import React from 'react';
import { UserCard } from './components/RequiredoptionalProps';
import { GreetB } from './components/DefultProps';
import { Panel } from './components/ChildrenReactNode';
import { RequiredChildrens } from './components/ChildrenReactNode';
import { Button } from './components/ComponentProps';
const App = () => {
  return (
    <div>
      <UserCard id={'1'} name="name" subtitle={<p>hello </p>} />
      <GreetB name="adl" shout="sdsa" />
      <Panel
        title="Panle"
        children={
          <>
            <ul>
              <li>hello</li>
            </ul>
          </>
        }
      />
      <RequiredChildrens title="hell">
        <p>p tag is my pokie </p>
      </RequiredChildrens>
      <Button onClick={() => alert('okey')}>click</Button>
    </div>
  );
};

export default App;
