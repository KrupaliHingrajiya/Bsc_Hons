import React, { createContext, useContext, useState } from 'react'
const NameContext = createContext()

function A() {
    const [name, setName] = useState()
    return (
        <>
            <B />
        </>
    )
}

function B() {
    const { setName } = useContext(NameContext);
    return (
        <>
            <div className="border border-danger p-2">
                B
                <button
                    onClick={() => {
                        setName("Hingrajiya");
                    }}
                    className="btn btn-danger"
                >
                    Change
                </button>
                <C />
            </div>
        </>
    );
}

function C() {
    return (
        <>
            <div className="border border-info p-2">
                C
                <D />
            </div>
        </>
    );
}

function D() {
  const { name } = useContext(NameContext);

  return (
    <>
      <div className="border border-primary p-2">
        D
        <br />
        Hello from {name}
      </div>
    </>
  );
}

function Context() {
    const [name, setName] = useState("Krupali");
    const roll = 101;
    return (
        <>
            <NameContext.Provider value={{ name, roll, setName }}>
                <div className="border border-primary p-2">
                    App
                    <A />
                </div>
            </NameContext.Provider>
        </>
    );
}

export default Context
