type ErrOpt = {
    status: number;
    title: string;
    detail?: any;
}

interface Err extends ErrOpt{
    toJson: () => Record<string, unknown>;
}


export class BaseErr extends Error implements Err {

    private readonly _opt: ErrOpt;

    constructor(opt: ErrOpt) {
        super(opt.title);
        this._opt = opt;
    }

    get status() {return this._opt.status}
    get title() {return this._opt.title}
    get detail() {return this._opt.detail}

    toJson() {return this._opt}
}

export class ClientErr extends BaseErr {

    constructor(opt: Omit<ErrOpt, "status"> & {status?: ErrOpt["status"]}) {
        super({
            ...opt,
            status: opt.status || 400
        });
    }

}

export class InternalErr extends BaseErr {

    constructor(opt: Omit<ErrOpt, "status"> & {status?: ErrOpt["status"]}) {
        super({
            ...opt,
            status: opt.status || 500
        });
    }
}