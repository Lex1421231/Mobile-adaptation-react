const { createRoot } = ReactDOM;

function App() {
    return (
        <div className="app">       
            <Header />
            <Main />
            <Left />
            <Right />
            <Footer />  
        </div>
    );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);