export class UserResponseDTO{
    private constructor(
        private id:number,
        private name:string,
        private descroption:string
    ){}

    public static create(obj:unknown){
        if(!obj || typeof obj !=='object'){
            throw new Error('invalid data')
        } 
        const {name, description } = obj as Record<string, unknown>;
        if (!name || typeof name!=='string' || !name.trim()) {
            throw new Error('name is required');
        }
        if (!id || typeof id!=='number' || id<0) {
            throw new Error('age is required');
        }

        return new UserResponseDTO(id,name,description);
    }


}