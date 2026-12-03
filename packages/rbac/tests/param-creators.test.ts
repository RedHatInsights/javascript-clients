import type { BaseAPI } from '@redhat-cloud-services/javascript-clients-shared/base';
import type { RequestArgs } from '@redhat-cloud-services/javascript-clients-shared/common';
import { optInEligibilityParamCreator } from '../src/OptInEligibility';
import { optInUpdateParamCreator } from '../src/OptInUpdate';
import { groupsAddPrincipalsParamCreator } from '../src/v2/GroupsAddPrincipals';
import { groupsRemovePrincipalsParamCreator } from '../src/v2/GroupsRemovePrincipals';

const captureRequest = () => {
  const sendRequest = jest.fn(async (request: Promise<RequestArgs>) => request);
  return { sendRequest, asClientSendRequest: sendRequest as unknown as BaseAPI['sendRequest'] };
};

describe('generated RBAC parameter creators', () => {
  it('keeps positional Axios options on a parameterless operation', async () => {
    const { sendRequest, asClientSendRequest } = captureRequest();
    await optInEligibilityParamCreator(asClientSendRequest, { timeout: 1234, headers: { 'X-Test': 'yes' } });

    const request = await sendRequest.mock.calls[0][0];
    expect(request.options.timeout).toBe(1234);
    expect(request.options.headers).toEqual({ 'X-Test': 'yes' });
  });

  it('accepts a positional request body without Axios options', async () => {
    const { sendRequest, asClientSendRequest } = captureRequest();
    await optInUpdateParamCreator(asClientSendRequest, { v2_opted_in: true });

    const request = await sendRequest.mock.calls[0][0];
    expect(request.serializeData).toEqual({ v2_opted_in: true });
  });

  it('accepts either principal input shape and optional positional filters', async () => {
    const { sendRequest, asClientSendRequest } = captureRequest();
    await groupsAddPrincipalsParamCreator(asClientSendRequest, 'group-id', { usernames: ['alice'] });
    await groupsAddPrincipalsParamCreator(asClientSendRequest, 'group-id', { service_accounts: ['client-id'] });
    await groupsRemovePrincipalsParamCreator(asClientSendRequest, 'group-id', 'alice');

    const requests = await Promise.all(sendRequest.mock.calls.map(([request]) => request));
    expect(requests[0].serializeData).toEqual({ usernames: ['alice'] });
    expect(requests[1].serializeData).toEqual({ service_accounts: ['client-id'] });
    expect(requests[2].urlObj.searchParams.get('usernames')).toBe('alice');
  });
});
