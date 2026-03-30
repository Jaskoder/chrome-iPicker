export const htmlStyle = `


@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

.app {
    --radius : 28px;
}
::-webkit-scrollbar {
    width: 10px;
    height: 80%;
}

::-webkit-scrollbar-thumb {
    background-color: #1b1b1b;
    border-radius: 5px;
}
::-webkit-scrollbar-track {
    border-radius: 5px;
    padding: 15px 0;
}
.app .picker-app {

    position: fixed;
    top: 50%;
    left : 50%;
    transform: translate(-50%, -50%);
    display: flex;
    width: 80vw;
    height: 90vh;
    background: #eff8ff;
    box-shadow: 0 0 8px 9px #33333322;
    padding: 0;
    border-radius: var(--radius);
    animation: slide 0.6s ease-out;
    z-index: 9999;
    font-family: 'Inter', sans-serif;
}

.picker-app .side-bar {
    width: 5%;
    height: 100%;
    background: #1b1b1b;
    border-radius: var(--radius) 0 0 var(--radius);
}

.side-bar h3 {
    text-align: center;
    color: #999;
}
.picker-app .main {
    width: 95%;
    height: 100%;
    border-radius: 0 0 var(--radius) 0;
}
.main .title-bar {
    background: #fff;
    padding: 15px;
    align-content: center;
    border-radius: 0 var(--radius) 0 0;
}

.title-bar span {
    display: block;
    text-align: center;
    color: #353535;
}

.main .tip {
    padding: 15px;
}

.tip h3 {
    font-size: 14px;
    font-weight: 300;
    color: #353535;
    text-align: center;
    margin: 0;
}
.main .galery {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.6rem;
    padding: 0 25px;
    max-height: 80%;
    overflow-y: scroll;
    border-radius: var(--radius);
}

.galery .image-item {
    padding: 25px;
    background: #fff;
    border-radius: 37px;
    border: none;
    transition: 0.3s;
}
.image-item:hover {
    transform: scale(1.09);
}
.image-item img {
    height: auto;
    width: 100%;
    border-radius: 12px;
}

.image-item span {
    display: block;
    text-align: center;
    font-size: 14px;
    color: #353535;
}
.app .start-btn {
    position: fixed;
    bottom: 6rem;
    right: 0;
    height: 45px;
    width: 100px;
    background: #a91de0;
    color: #fff;
    border-radius: 28px 0 0 28px;
    border: none;
    outline: none;
    text-transform: uppercase;
    cursor: pointer;
    box-shadow: 0 0 8px 8px #46344d22;
    transition: 0.3s;
    opacity: 0.3;
    z-index: 10001;
}

.start-btn:hover {
    width: 120px;
    opacity: 1;
}

.app .overlay {
    position: fixed;
    top:  0;
    left: 0;
    bottom: 0;
    right: 0;
    background-color: #353535;
    opacity: 1;
    z-index: 9998;
    animation: darken 1s ease forwards;
}

@keyframes slide {
    from {
        left: -150%;
    } to {
        left: 50%;
    }
}

@keyframes darken {
    from {
        opacity: 1;
    } to {
        opacity: 0.7;
    }
}


`

export default {htmlStyle}