<template>
    <header class="farm-header">
        <div class="farm-header-content">
            <h1>farmfolio</h1>
            <p>журнал наблюдения за культурами stardew valley</p>
        </div>
    </header>

    <nav class="farm-nav">
        <RouterLink to="/">дневник</RouterLink>
        <RouterLink to="/analytics">аналитика</RouterLink>
    </nav>
</template>

<style scoped>
.farm-nav {
    display: flex;
    justify-content: center;
    gap: 12px;
    padding: 12px 24px;
    background-color: #f1dfbd;
    border-bottom: 3px solid #51391f;
}

.farm-nav a {
    padding: 10px 16px;
    border: 2px solid #8a6743;
    background-color: #f0dfba;
    color: #2c2216;
    font-family: "pixel font", monospace;
    font-size: 11px;
    text-decoration: none;
}

.farm-nav .router-link-exact-active {
    background-color: #46523a;
    border-color: #283923;
    color: #fff1c8;
}
</style>