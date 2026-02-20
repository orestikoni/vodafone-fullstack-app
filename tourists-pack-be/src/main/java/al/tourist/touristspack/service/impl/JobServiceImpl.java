package al.tourist.touristspack.service.impl;

import al.tourist.touristspack.dto.CreateJobRequest;
import al.tourist.touristspack.exception.ResourceAlreadyExistsException;
import al.tourist.touristspack.exception.ResourceNotFoundException;
import al.tourist.touristspack.model.Job;
import al.tourist.touristspack.repository.JobRepository;
import al.tourist.touristspack.service.JobService;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class JobServiceImpl implements JobService {

    private final JobRepository repo;

    public JobServiceImpl(JobRepository repo) {
        this.repo = repo;
    }

    @Override
    public List<Job> findAll() {
        return repo.findAll();
    }

    @Override
    public Job findById(String id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Job", id));
    }

    @Override
    public Job create(CreateJobRequest req) {
        String idToUse = req.getId();
        if (idToUse == null || idToUse.isBlank()) {
            // generate friendly unique id if none provided (UUID prefix)
            idToUse = "J-" + UUID.randomUUID().toString().substring(0, 8);
        } else {
            // if provided and exists -> conflict
            if (repo.existsById(idToUse)) {
                throw new ResourceAlreadyExistsException("Job", idToUse);
            }
        }

        Job job = Job.builder()
                .id(idToUse)
                .title(req.getTitle())
                .dept(req.getDept())
                .location(req.getLocation())
                .type(req.getType())
                .intro(req.getIntro())
                .salary(req.getSalary())
                .image(req.getImage())
                .responsibilities(req.getResponsibilities() != null ? req.getResponsibilities() : new ArrayList<>())
                .requirements(req.getRequirements() != null ? req.getRequirements() : new ArrayList<>())
                .build();

        return repo.save(job);
    }

    @Override
    public Job update(String id, CreateJobRequest req) {
        Job existing = repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Job", id));
        existing.setTitle(req.getTitle());
        existing.setDept(req.getDept());
        existing.setLocation(req.getLocation());
        existing.setType(req.getType());
        existing.setIntro(req.getIntro());
        existing.setSalary(req.getSalary());
        existing.setImage(req.getImage());
        existing.setResponsibilities(req.getResponsibilities() != null ? req.getResponsibilities() : new ArrayList<>());
        existing.setRequirements(req.getRequirements() != null ? req.getRequirements() : new ArrayList<>());
        return repo.save(existing);
    }

    @Override
    public void delete(String id) {
        if (!repo.existsById(id)) throw new ResourceNotFoundException("Job", id);
        repo.deleteById(id);
    }
}
