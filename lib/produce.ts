export type ProductRespone = {
    id : number;
    title : string;
    slug : string;
    price : number;
    description : string;
    // category : Category;
    images : [""]
}

export type ProductRequest = {
    title :string,
    price : string,
    description : string,
    categoryId :number,
    images : string[]
}

export type Category = {
    id : number;
    name : string;
}

