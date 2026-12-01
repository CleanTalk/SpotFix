class SpotFixSourcesLoader {

    constructor() {
        this.loadAll();
    }

    getCSSCode() {
        // global gulp wrapper var
        if(spotFixCSS) {
            return spotFixCSS;
        }
    }

    loadAll() {
        // Fonts are embedded into spotFixCSS (styles/spotfix-fonts.css), nothing is loaded from Google Fonts.
        this.loadCSS();
    };

    loadCSS() {
        const style = document.createElement('style');
        style.setAttribute('id', 'spotfix_css');
        style.textContent = this.getCSSCode();
        document.head.appendChild(style);
    }
}
