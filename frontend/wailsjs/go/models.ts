export namespace main {
	
	export class TabData {
	    id: string;
	    filePath: string;
	    fileName: string;
	    content: string;
	    isDirty: boolean;
	    isActive: boolean;
	    tempFilePath: string;
	    // Go type: time
	    lastSaved: any;
	    cursorPos: number;
	
	    static createFrom(source: any = {}) {
	        return new TabData(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.filePath = source["filePath"];
	        this.fileName = source["fileName"];
	        this.content = source["content"];
	        this.isDirty = source["isDirty"];
	        this.isActive = source["isActive"];
	        this.tempFilePath = source["tempFilePath"];
	        this.lastSaved = this.convertValues(source["lastSaved"], null);
	        this.cursorPos = source["cursorPos"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class SessionData {
	    tabs: TabData[];
	    activeTabId: string;
	    // Go type: time
	    lastModified: any;
	
	    static createFrom(source: any = {}) {
	        return new SessionData(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.tabs = this.convertValues(source["tabs"], TabData);
	        this.activeTabId = source["activeTabId"];
	        this.lastModified = this.convertValues(source["lastModified"], null);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

}

