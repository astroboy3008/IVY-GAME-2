body {
    margin: 0;
    padding: 0;
    background: #000;
    color: #fff;
    font-family: Arial, sans-serif;
    overflow: hidden;
}

#start-screen {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to bottom right, #004d00, #001a00);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
}

#start-screen h1 {
    font-size: 3rem;
    margin-bottom: 20px;
    color: #7CFC00; /* IVY green */
}

#start-btn {
    padding: 15px 30px;
    font-size: 1.5rem;
    background: #7CFC00;
    border: none;
    cursor: pointer;
    border-radius: 8px;
    transition: transform 0.2s, background 0.3s;
}

#start-btn:hover {
    transform: scale(1.1);
    background: #00FF00;
}

canvas {
    display: block;
    background: #111;
}
