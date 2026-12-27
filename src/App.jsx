
import { useCallback, useRef, useState } from "react";
import {
    useLocalStorage,
    useDebounce,
    useFetch,
    useWindowSize,
    useToggle,
    useForm,
    usePrevious,
    useOutsideClick
} from "./hooks";

function App() {
    const [name, setName] = useLocalStorage("username", "");
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 500);

    const { data, loading, error, refetch } = useFetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    const { width, height } = useWindowSize();

    const [isOpen, toggle] = useToggle(false);

    const [count, setCount] = useState(0);
    const previousCount = usePrevious(count);

    const boxRef = useRef(null);
    const [showBox, setShowBox] = useState(false);

    const closeBox = useCallback(() => {
        setShowBox(false);
    }, []);

    useOutsideClick(boxRef, closeBox);

    const {
        values,
        errors,
        handleChange,
        handleSubmit,
        resetForm
    } = useForm(
        {
            name: "",
            email: ""
        },
        (values) => {
            const errors = {};

            if (!values.name.trim()) {
                errors.name = "Name is required";
            }

            if (!values.email.includes("@")) {
                errors.email = "Enter a valid email";
            }

            return errors;
        }
    );

    function submitForm(values) {
        alert("Form submitted: " + values.name);
        resetForm();
    }

    return (
        <div className="container">
            <h1>Custom Hooks Library</h1>
            <p className="subtitle">React reusable Hooks demonstration</p>

            <div className="section">
                <h2>1. useLocalStorage</h2>
                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <p>Saved name: {name}</p>
                <small>Your name stays saved after refreshing.</small>
            </div>

            <div className="section">
                <h2>2. useDebounce</h2>
                <input
                    type="text"
                    placeholder="Type something..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <p>Original value: {search}</p>
                <p>Debounced value: {debouncedSearch}</p>
            </div>

            <div className="section">
                <h2>3. useFetch</h2>
                <button onClick={refetch}>Refresh Users</button>

                {loading && <p>Loading users...</p>}
                {error && <p className="error">{error}</p>}

                {data && (
                    <ul>
                        {data.slice(0, 5).map((user) => (
                            <li key={user.id}>{user.name}</li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="section">
                <h2>4. useWindowSize</h2>
                <p>Width: {width}px</p>
                <p>Height: {height}px</p>
                <small>Resize your browser to see the changes.</small>
            </div>

            <div className="section">
                <h2>5. useToggle</h2>
                <button onClick={toggle}>
                    {isOpen ? "Hide Message" : "Show Message"}
                </button>

                {isOpen && <p>The message is now visible.</p>}
            </div>

            <div className="section">
                <h2>6. useForm</h2>

                <form onSubmit={handleSubmit(submitForm)}>
                    <input
                        name="name"
                        placeholder="Enter name"
                        value={values.name}
                        onChange={handleChange}
                    />

                    {errors.name && (
                        <p className="error">{errors.name}</p>
                    )}

                    <input
                        name="email"
                        placeholder="Enter email"
                        value={values.email}
                        onChange={handleChange}
                    />

                    {errors.email && (
                        <p className="error">{errors.email}</p>
                    )}

                    <button type="submit">Submit Form</button>
                    <button type="button" onClick={resetForm}>
                        Reset
                    </button>
                </form>
            </div>

            <div className="section">
                <h2>7. usePrevious</h2>
                <h3>Current Count: {count}</h3>
                <h3>Previous Count: {previousCount ?? "None"}</h3>

                <button onClick={() => setCount((prev) => prev + 1)}>
                    Increase Count
                </button>
            </div>

            <div className="section">
                <h2>8. useOutsideClick</h2>

                <button onClick={() => setShowBox(true)}>
                    Open Box
                </button>

                {showBox && (
                    <div className="outside-box" ref={boxRef}>
                        <h3>Click outside this box</h3>
                        <p>The box will close automatically.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;
