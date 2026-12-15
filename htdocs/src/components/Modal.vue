<template>
    <div class="backdrop">
        <div class="modal">
            <p>contenuto della modale</p>
        </div>
    </div>
</template>

<style>
.modal{
    width: 400px;
    padding: 20px;
    margin:100px auto;
    border-radius: 10px;
    background-color: #fff;
}
.backdrop{
    position: fixed;
    top:0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0,0,0,.5);
}
</style>