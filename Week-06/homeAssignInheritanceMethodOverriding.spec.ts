
// Step 1: Create Superclass Browser

export class Browser {

    browserName: string;
    browserVersion: string;

    constructor(browserName: string, browserVersion: string) {
        this.browserName = browserName;
        this.browserVersion = browserVersion;
    }

    openURL(): void {
        console.log(`Opening URL in ${this.browserName}`);
    }

    closeBrowser(): void {
        console.log(`Closing ${this.browserName} browser`);
    }

    navigateBack(): void {
        console.log(`Navigating back in ${this.browserName}`);
    }
}

// Step 2: Create Chrome Child Class

export class Chrome extends Browser {

    constructor(browserVersion: string) {
        super("Chrome", browserVersion);
    }

    openIncognito(): void {
        console.log("Opening Chrome in Incognito mode");
    }

    clearCache(): void {
        console.log("Chrome cache cleared");
    }

    override openURL(): void {
        console.log(`Opening URL in Chrome version ${this.browserVersion}`);
    }
}

// Step 3: Create Edge Child Class

export class Edge extends Browser {

    constructor(browserVersion: string) {
        super("Edge", browserVersion);
    }

    takeSnap(): void {
        console.log("Taking screenshot in Edge");
    }

    clearCookies(): void {
        console.log("Edge cookies cleared");
    }

    override navigateBack(): void {
        console.log("Navigating back in Edge browser");
    }
}

// Step 4: Create Safari Child Class

export class Safari extends Browser {

    constructor(browserVersion: string) {
        super("Safari", browserVersion);
    }

    readerMode(): void {
        console.log("Enabling Safari Reader Mode");
    }

    fullScreenMode(): void {
        console.log("Enabling Safari Full Screen Mode");
    }

    override closeBrowser(): void {
        console.log("Closing Safari browser");
    }
}

// Step 5: Test Browser Classes

export function testBrowser(): void {

    // Chrome Object
    const chrome = new Chrome("120.0");

    chrome.openURL();
    chrome.openIncognito();
    chrome.clearCache();
    chrome.navigateBack();
    chrome.closeBrowser();

    console.log("-------------------");

    // Edge Object
    const edge = new Edge("121.0");

    edge.openURL();
    edge.takeSnap();
    edge.clearCookies();
    edge.navigateBack();
    edge.closeBrowser();

    console.log("-------------------");

    // Safari Object
    const safari = new Safari("17.0");

    safari.openURL();
    safari.readerMode();
    safari.fullScreenMode();
    safari.navigateBack();
    safari.closeBrowser();
}

// Call the function
testBrowser();