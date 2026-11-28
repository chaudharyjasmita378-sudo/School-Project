

export const ucFirst = (text:string) => {
    return text.charAt(0).toUpperCase()+text.substring(1)

}

export const nameImage = (name:string) => {
    const names = name.split(" ");
    const firstLetters = names.map(str => str[0]);
    return firstLetters.join("").toUpperCase();
}

    