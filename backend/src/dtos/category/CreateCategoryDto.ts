export class CreateCategoryDTO{
    private name:string;
    private description: string

    private constructor(
        name:string, 
        description:string){
            this.name= name;
            this.description= description;
    }


    public static create(obj:unknown){

        if (!obj) {
            throw new Error('user cannot be empty');
        }
        if (typeof obj !=='object') {
            throw new Error('user must be an object');
        }
      
        const {name, description} = obj as Record<string, unknown>;

        if (!name || typeof name!=='string' || !name.trim()) {
            throw new Error('name is required');
        }
        if (name.length < 1 || name.length > 255){
            throw new Error('invalid sting length');
        }
        if (!description || typeof description!=='string' || !description.trim()) {
            throw new Error('description is required');
        }

        return new CreateCategoryDTO(name, description);
    }

}
