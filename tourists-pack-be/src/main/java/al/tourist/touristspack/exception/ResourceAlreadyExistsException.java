package al.tourist.touristspack.exception;

public class ResourceAlreadyExistsException extends RuntimeException {
    public ResourceAlreadyExistsException(String resource, Object id) {
        super(resource + " already exists for " + id);
    }
}
