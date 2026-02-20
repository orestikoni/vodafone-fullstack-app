package al.tourist.touristspack.service;

import al.tourist.touristspack.dto.CreateJobRequest;
import al.tourist.touristspack.model.Job;

import java.util.List;

public interface JobService {
    List<Job> findAll();
    Job findById(String id);
    Job create(CreateJobRequest req);
    Job update(String id, CreateJobRequest req);
    void delete(String id);
}
